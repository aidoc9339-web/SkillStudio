"""Call import_sheet with an absolute PNG path in Unreal Editor Python."""
import os
import unreal


def import_sheet(filename, destination="/Game/SkillFlare3D", save=False):
    if not os.path.isfile(filename) or not filename.lower().endswith(".png"):
        raise ValueError("Expected a PNG sheet")
    asset = destination + "/" + os.path.splitext(os.path.basename(filename))[0]
    if unreal.EditorAssetLibrary.does_asset_exist(asset):
        raise FileExistsError(asset)
    task = unreal.AssetImportTask()
    task.filename = os.path.abspath(filename)
    task.destination_path = destination
    task.automated = True
    task.replace_existing = False
    task.save = False
    unreal.AssetToolsHelpers.get_asset_tools().import_asset_tasks([task])
    textures = [x for x in task.get_objects() if isinstance(x, unreal.Texture2D)]
    if len(textures) != 1:
        raise RuntimeError("Expected one Texture2D")
    texture = textures[0]
    texture.set_editor_property("address_x", unreal.TextureAddress.TA_CLAMP)
    texture.set_editor_property("address_y", unreal.TextureAddress.TA_CLAMP)
    if save and not unreal.EditorAssetLibrary.save_loaded_asset(texture, False):
        raise RuntimeError("Unable to save texture")
    return texture
