@tool
extends EditorScript

# Select the direction explicitly. Use a fresh destination for each export.
const IMPORT := true
const JSON_PATH := "res://SkillCombo.json"
const RESOURCE_PATH := "res://SkillCombo.tres"
const OUTPUT_PATH := "res://SkillCombo-out.json"

func _run() -> void:
	var status: Error
	if IMPORT:
		if FileAccess.file_exists(RESOURCE_PATH):
			push_error("Choose a new resource path first")
			return
		var lab := SkillCombo.new()
		status = lab.load_spec(JSON_PATH)
		if status == OK:
			status = ResourceSaver.save(lab, RESOURCE_PATH)
	else:
		var lab := load(RESOURCE_PATH) as SkillCombo
		if not lab:
			push_error("Select a SkillCombo resource")
			return
		status = lab.export_spec(OUTPUT_PATH)
	print("SkillCombo transfer: ", error_string(status))
