@tool
extends EditorScript

# Select the direction explicitly. Use a fresh destination for each export.
const IMPORT := true
const JSON_PATH := "res://SkillFormula.json"
const RESOURCE_PATH := "res://SkillFormula.tres"
const OUTPUT_PATH := "res://SkillFormula-out.json"

func _run() -> void:
	var status: Error
	if IMPORT:
		if FileAccess.file_exists(RESOURCE_PATH):
			push_error("Choose a new resource path first")
			return
		var lab := SkillFormula.new()
		status = lab.load_spec(JSON_PATH)
		if status == OK:
			status = ResourceSaver.save(lab, RESOURCE_PATH)
	else:
		var lab := load(RESOURCE_PATH) as SkillFormula
		if not lab:
			push_error("Select a SkillFormula resource")
			return
		status = lab.export_spec(OUTPUT_PATH)
	print("SkillFormula transfer: ", error_string(status))
